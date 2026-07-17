# Dockerfile
# Authors: Caroline Kung, Cynthia Kirupakaran
# Course: SWE645 - Component Based Software Development 
# Purpose: Containerizes the React front-end app using a multi-stage build with nginx

# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
