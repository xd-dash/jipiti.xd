.PHONY: install build check test serve

install:
	npm ci

build:
	npm run build

check:
	npm run check

test:
	npm test

serve:
	npm run serve
