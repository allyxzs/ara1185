.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1185 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1185 demo
grafico:
	./bin/ara1185 grafico assets/grafico.svg
serve:
	./bin/ara1185 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1185 grafico /tmp/ara1185-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1185-grafico-check.svg
	./bin/ara1185 demo > /dev/null
	./bin/ara1185 analyze exemplo/dados.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
