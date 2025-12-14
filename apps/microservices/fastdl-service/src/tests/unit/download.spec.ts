import { FastifyInstance } from 'fastify';
import fs from 'fs';
import path from 'path';
import Fastify from 'fastify';
import downloadRoutes from '../../routes/download.js';

describe('Download Routes', () => {
  let app: FastifyInstance;
  const testFileName = 'test-file.txt';
  const testFileContent = 'Hello, FastDL!';

  beforeAll(async () => {
    app = Fastify();
    await app.register(downloadRoutes);
    await app.ready();

    // Create a test file
    const downloadsDir = path.join(__dirname, '../../../downloads');
    if (!fs.existsSync(downloadsDir)) {
      fs.mkdirSync(downloadsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(downloadsDir, testFileName), testFileContent);
  });

  afterAll(async () => {
    // Clean up test file
    const testFilePath = path.join(__dirname, '../../../downloads', testFileName);
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
    await app.close();
  });

  describe('GET /api/files', () => {
    it('should return list of files', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/files',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.files).toBeDefined();
      expect(Array.isArray(body.files)).toBe(true);

      const testFile = body.files.find((f: any) => f.name === testFileName);
      expect(testFile).toBeDefined();
      expect(testFile.size).toBe(testFileContent.length);
      expect(testFile.url).toBe(`/downloads/${testFileName}`);
    });
  });

  describe('GET /api/files/:filename', () => {
    it('should return file info for existing file', async () => {
      const response = await app.inject({
        method: 'GET',
        url: `/api/files/${testFileName}`,
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.name).toBe(testFileName);
      expect(body.size).toBe(testFileContent.length);
      expect(body.url).toBe(`/downloads/${testFileName}`);
    });

    it('should return 404 for non-existing file', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/files/non-existing.txt',
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('File not found');
    });
  });

  describe('GET /api/download/:filename', () => {
    it('should download existing file', async () => {
      const response = await app.inject({
        method: 'GET',
        url: `/api/download/${testFileName}`,
      });

      expect(response.statusCode).toBe(200);
      expect(response.headers['content-disposition']).toContain(`attachment; filename="${testFileName}"`);
      expect(response.body).toBe(testFileContent);
    });

    it('should return 404 for non-existing file download', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/download/non-existing.txt',
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('File not found');
    });
  });
});
