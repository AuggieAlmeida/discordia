FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy source code
COPY build/ ./build/

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S fastdl -u 1001

# Create downloads directory
RUN mkdir -p /app/downloads && chown -R fastdl:nodejs /app

USER fastdl

EXPOSE 3002

CMD ["node", "build/index.js"]
