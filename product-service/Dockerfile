FROM node:20.19.4

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json first (better for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your service runs on
EXPOSE 5000

# Start the application
CMD ["npm", "run", "dev"]
