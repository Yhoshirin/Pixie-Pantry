# ==============================
# Etapa de build (React)
# ==============================
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ==============================
# Etapa de producción (Nginx)
# ==============================
FROM nginx:alpine
# Copiamos el build de React
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiamos configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf



# Exponer el puerto 80 (el estándar HTTP)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
