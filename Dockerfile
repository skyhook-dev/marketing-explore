FROM alpine

WORKDIR /app

ADD . /app

CMD ["/bin/sh", "-c", "while true; do echo 'Hello Skyhook'; sleep 10; done"]
