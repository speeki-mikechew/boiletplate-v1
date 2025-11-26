#!/bin/bash

CHECK_FILE=/public_url_set

if test -f "$CHECK_FILE"; then
    echo "$CHECK_FILE exists. Skiping public url modification"
    exit;
fi

touch $CHECK_FILE

if [ -z "$PUBLIC_URL" ]; then
    echo "PUBLIC_URL env does not exists. Skiping public url modification"
fi

sed -i -e "s#href=\"/#href=\"$PUBLIC_URL/#g" /usr/share/nginx/html/index.html
sed -i -e "s#src=\"/#src=\"$PUBLIC_URL/#g" /usr/share/nginx/html/index.html
