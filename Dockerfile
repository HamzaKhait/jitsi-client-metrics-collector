# Use an official Node.js runtime as a parent image
FROM node:26.15-slim

# Create a working directory
WORKDIR /jcmc

# Copy the current directory contents into the container at /workspace
COPY . .

# Install the exact versions of package-lock.json, without the release tooling (devDependencies)
RUN npm ci --omit=dev

# Command to run the app
CMD ["npm", "start"]
