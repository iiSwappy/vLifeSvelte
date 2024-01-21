# FROM node:18 as builder
# WORKDIR /home/vLifePlatform
# COPY . .

# RUN npm install 
# RUN npm run build
# FROM node:18 as express_server
# WORKDIR /home/app
# COPY --from=builder /home/vLifePlatform/build /home/app/build

# COPY --from=builder /home/vLifePlatform/package.json /home/app/package.json
# COPY --from=builder /home/vLifePlatform/server.js /home/app/server.js
# RUN npm install express
# EXPOSE 8080
# CMD ["node", "server.js"]

# FROM node:18
# WORKDIR /app
# COPY package.json ./
# RUN npm install
# EXPOSE 5173
# CMD ["npm", "run", "dev"]

# Use a Node.js base image
FROM node:18 as base

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json (or yarn.lock)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your SvelteKit application source code
COPY . .

# Expose the port that SvelteKit runs on
EXPOSE 5173

# Run the development server
CMD ["npm", "run", "dev", "--", "--host"]