# Stage 1: Build the Angular app
FROM node:22.12.0 AS build

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the project files
COPY . .

# Install Angular CLI globally
RUN npm install -g @angular/cli

# Build the Angular app for development
RUN ng build --configuration=development

# Stage 2: Serve the app using Node.js
FROM node:22.12.0-alpine

# Set the working directory
WORKDIR /app

# Copy the build output from the previous stage
COPY --from=build /app/dist/grand-technology/browser /app/dist

# Install a simple HTTP server globally or use express if you prefer
RUN npm install -g serve

# Expose port 5000 (or any other port you prefer)
EXPOSE 4444

# Command to serve the Angular app
CMD ["serve", "-s", "dist", "-l", "4444"]