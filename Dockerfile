# FROM node:17-alpine as static-builder

# WORKDIR /home/node/app
# COPY . /home/node/app

# RUN export NODE_OPTIONS=--max-old-space-size=1400; npm install --production --verbose
# RUN npm run build \
# 		&& cp src/robots.txt build/robots.txt \
# 		&& ls -lart build

# FROM nginx:1.21.3-alpine as prod-build-from-static-builder

# COPY --from=static-builder /home/node/app/build /usr/share/nginx/html
# COPY env/nginx.default.conf /etc/nginx/conf.d/default.conf

FROM nginx:1.21.3-alpine as prod-build-from-host

COPY build /usr/share/nginx/html
COPY env/nginx.default.conf /etc/nginx/conf.d/default.conf
