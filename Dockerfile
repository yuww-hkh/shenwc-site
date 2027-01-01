FROM node:22-alpine
WORKDIR /app
COPY . ./
RUN node decode-assets.js
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server.js"]
