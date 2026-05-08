FROM node:22-alpine

WORKDIR /app

COPY package*  ./

RUN npm install
COPY . .
EXPOSE 4004
CMD [ "npm", "start" ]