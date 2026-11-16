FROM node:26.13 AS build-frontend
WORKDIR /build
COPY ./frontend .
RUN npm ci
RUN npm run build

FROM node:26.13
WORKDIR /app
COPY --from=build-frontend /build/dist /app/index
COPY ./backend .
COPY .env .
RUN npm ci
CMD ["npm", "run", "start"]
