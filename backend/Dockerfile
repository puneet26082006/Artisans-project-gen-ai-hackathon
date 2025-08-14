# Use official Node.js image
FROM node:20

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --only=production

# Copy all files
COPY . .

# Expose port
EXPOSE 8080

# Start app
CMD ["npm", "start"]
