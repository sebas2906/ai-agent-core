# Imagen base
FROM node:20-alpine

# Crear directorio de trabajo
WORKDIR /usr/src/app

# Copiar package.json y lock primero (para aprovechar cache)
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Exponer el puerto de Nest (por defecto 3000)
EXPOSE 3000

# Comando por defecto (modo desarrollo)
CMD ["npm", "run", "start:dev"]
