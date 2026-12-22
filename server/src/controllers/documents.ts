import type { Request, Response } from 'express';
import Document from '../models/document.js';
import Chunk from '../models/chunk.js';
import { chunkText } from '../utils/chunk.js';
import { createEmbedding } from '../utils/embeddings.js';
import { PDFParse } from 'pdf-parse';
import { readFileSync } from 'fs';
import mongoose from 'mongoose';

export const uploadDocument = async (req: Request, res: Response): Promise<void> => {
    if (!req.file) {
        res.status(400).send({
            success: false,
            data: null,
            error: { message: 'File is required' },
        });
        return;
    }

    // Parse file
    const buffer = readFileSync(req.file.path);
    const parser = new PDFParse({ data: buffer });
    const { text } = await parser.getText();

    // Chunk text
    const chunks = chunkText(text);

    // Extract title from the body, or req.file.originalname
    const title = req.body.title || req.file.originalname;

    const document = await Document.create({
        title,
        fileName: req.file.originalname,
        userId: req.user!.userId,
    });

    // For each chunk, create Chunk document
    await Promise.all(
        chunks.map(async (chunk) =>
            Chunk.create({
                documentId: document._id,
                text: chunk,
                embedding: await createEmbedding(chunk),
            })
        )
    );

    res.status(201).send({
        success: true,
        data: document,
        error: null
    });
};

export const listDocuments = async (req: Request, res: Response): Promise<void> => {
    const documents = await Document.find({ userId: req.user!.userId });
    res.status(200).send({
        success: true,
        data: documents,
        error: null
    });
};

export const getDocument = (req: Request, res: Response): void => {
    res.status(200).send({
        success: true,
        data: {},
        error: null
    });
};

export const deleteDocument = async (req: Request, res: Response): Promise<void> => {
    const documentId = req.params.id;
    if (!mongoose.isValidObjectId(documentId)) {
        res.status(400).json({
            success: false,
            data: null,
            error: { message: 'Invalid document ID' },
        });
        return;
    }
    
    const document = await Document.findOneAndDelete({
        _id: documentId,
        userId: req.user!.userId,
    });
    
    if (!document) {
        res.status(404).json({
            success: false,
            data: null,
            error: { message: 'Document not found' },
        });
        return;
    }

    res.status(204).end();
};
