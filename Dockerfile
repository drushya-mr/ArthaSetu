FROM nginx:alpine

COPY ArthaSetu/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
