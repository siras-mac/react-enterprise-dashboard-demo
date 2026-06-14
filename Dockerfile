# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
# postinstall runs `msw init public` to emit the mock service worker into /public.
RUN npm install
COPY . ./
RUN npm run build

# ---- Runtime stage: serve the static SPA with nginx ----
FROM nginx:1.27-alpine AS final
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
