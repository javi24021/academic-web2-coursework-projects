FROM node:22-alpine
WORKDIR /app
COPY package.json ./
# reintentos y timeout para que no se quede colgado si falla la red
RUN npm config set fetch-retries 3 && npm config set fetch-timeout 30000 && npm install --legacy-peer-deps --no-audit --no-fund --loglevel=http
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]
