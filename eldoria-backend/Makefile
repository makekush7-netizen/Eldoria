.PHONY: install run build deploy logs

install:
	pip install -r requirements.txt

run:
	uvicorn app.main:app --reload --port 8000

build:
	sam build

deploy:
	sam build && sam deploy --guided

logs:
	sam logs -n eldoria-api --tail
