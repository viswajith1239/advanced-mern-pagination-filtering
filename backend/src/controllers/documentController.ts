import { Request, Response } from 'express';
import DocumentModel from '../models/DocumentModel';
import { parsePageLimit } from '../utils/parseQuery';
import { Parser as Json2CsvParser } from 'json2csv';


const parseDate = (str?: string) => {
  if (!str) return undefined;
  if (str.includes('-')) {
    const parts = str.split('-').map(Number);

    return parts[0] > 31
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date(parts[2], parts[1] - 1, parts[0]);
  }
  return new Date(str);
};


export const getDocuments = async (req: Request, res: Response) => {
  console.log("Entered into getDocuments");

  try {
    const {
      search,
      startDate,
      endDate,
      sortBy = "createdAt",
      sortOrder = "desc",
      tags,
    } = req.query as Record<string, string>;

    const { page, limit } = parsePageLimit(req.query as any);
    const skip = (page - 1) * limit;

    const pipeline: any[] = [];
    const match: any = {};

  
    if (search) {
      match.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

 
    if (startDate || endDate) {
      const start = parseDate(startDate);
      const end = parseDate(endDate);
      match.createdAt = {};
      if (start) match.createdAt.$gte = start;
      if (end) {
        end.setHours(23, 59, 59, 999);
        match.createdAt.$lte = end;
      }
    }

 
    if (tags) {
      const tagsArr = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagsArr.length) match.tags = { $all: tagsArr };
    }


    if (Object.keys(match).length) pipeline.push({ $match: match });

   
    pipeline.push({
      $facet: {
        metadata: [{ $count: "total" }],
        data: [
          { $sort: { [sortBy]: sortOrder === "asc" ? 1 : -1 } },
          { $skip: skip },
          { $limit: limit },
        ],
      },
    });

    const aggResult = await DocumentModel.aggregate(pipeline).exec();

    const metadata = aggResult[0]?.metadata?.[0]?.total || 0;
    const data = aggResult[0]?.data || [];

    res.json({
      total: metadata,
      page,
      limit,
      data,
    });
  } catch (err) {
    console.error("getDocuments error", err);
    res.status(500).json({ error: "Server error" });
  }
};


export const downloadCsv = async (req: Request, res: Response) => {
  try {
    const {
      search,
      startDate,
      endDate,
      sortBy = "createdAt",
      sortOrder = "desc",
      tags,
    } = req.query as Record<string, string>;

    const MAX_EXPORT = 5000;
    const pipeline: any[] = [];
    const match: any = {};

   
    if (search) {
      match.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    if (startDate || endDate) {
      const start = parseDate(startDate);
      const end = parseDate(endDate);
      match.createdAt = {};
      if (start) match.createdAt.$gte = start;
      if (end) {
        end.setHours(23, 59, 59, 999);
        match.createdAt.$lte = end;
      }
    }

    if (tags) {
      const tagsArr = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagsArr.length) match.tags = { $all: tagsArr };
    }

    if (Object.keys(match).length) pipeline.push({ $match: match });


    pipeline.push({
      $sort: { [sortBy]: sortOrder === "asc" ? 1 : -1 },
    });

    pipeline.push({ $limit: MAX_EXPORT });

  
    const rows = await DocumentModel.aggregate(pipeline).exec();

  
    const csvRows = rows.map((r: any) => ({
      id: r._id?.toString(),
      title: r.title,
      content: r.content || "",
      tags: (r.tags || []).join(","),
      amount: r.amount ?? "",
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : "",
    }));

   
    const fields = ["id", "title", "content", "tags", "amount", "createdAt"];
    const json2csv = new Json2CsvParser({ fields });
    const csv = json2csv.parse(csvRows);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="documents_export_${Date.now()}.csv"`
    );
    res.send(csv);
  } catch (err) {
    console.error("downloadCsv error", err);
    res.status(500).json({ error: "Server error" });
  }
};
