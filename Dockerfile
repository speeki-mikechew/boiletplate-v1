##############
#### BASE ####
##############
FROM node:22.20.0-alpine@sha256:dbcedd8aeab47fbc0f4dd4bffa55b7c3c729a707875968d467aaaea42d6225af as base

ONBUILD WORKDIR /app

ONBUILD ARG NPM_BASE_DOMAIN
ONBUILD ARG NPM_SCOPE
ONBUILD ARG NON_VOLOTILE_NPM_TOKEN

ONBUILD RUN npm config set "${NPM_SCOPE}:registry" "https://${NPM_BASE_DOMAIN}packages/npm/"
ONBUILD RUN npm config set "//${NPM_BASE_DOMAIN}packages/npm/:_authToken" "${NON_VOLOTILE_NPM_TOKEN}"
ONBUILD RUN npm config set "//${NPM_BASE_DOMAIN}projects/:_authToken" "${NON_VOLOTILE_NPM_TOKEN}"
ONBUILD RUN yarn config set "${NPM_SCOPE}:registry" "https://${NPM_BASE_DOMAIN}packages/npm/"

ENV HUSKY_SKIP_INSTALL=1

###############
#### BUILD ####
###############
FROM base as build

COPY package.json package.json
COPY yarn.lock yarn.lock

RUN yarn --frozen-lockfile --ignore-engines
COPY . .
ARG GENERATE_SOURCEMAP=true
RUN INLINE_RUNTIME_CHUNK=false yarn build

#################
#### RELEASE ####
#################
FROM nginx:alpine@sha256:61e01287e546aac28a3f56839c136b31f590273f3b41187a36f46f6a03bbfe22 as release
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
RUN apk add bash dos2unix

# Add configuration files
COPY .docker/ /tmp/docker
RUN find /tmp/docker -type f -print0 | xargs -0 dos2unix && \
    cp -r /tmp/docker/* / && rm -rf /tmp/docker

RUN chmod -R +x /docker-entrypoint.d/*

# for the /docker-entrypoint.d/env.sh script
COPY .env.example /.env

EXPOSE 3000
ARG APP_VERSION=dev
# variables in nginx template, they must exists, so we define the defaults here
ENV PORT=3000 \
    PUBLIC_URL= \
    SOURCE_MAPS_VISIBILITY=allow \
    REACT_APP_APP_VERSION=$APP_VERSION \
    REACT_APP_SENTRY_VERSION=$APP_VERSION


COPY --from=build /app/build /usr/share/nginx/html
