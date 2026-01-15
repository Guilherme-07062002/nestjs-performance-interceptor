
# Performance Interceptor

Este projeto demonstra um `Interceptor` de performance em NestJS e um exemplo de uso com um endpoint que calcula números de Fibonacci (tanto no processo principal quanto usando `worker_threads`).

- **Interceptor de performance**: implementado em `src/interceptors/logging.interceptor.ts`. Mede o tempo de execução de cada requisição usando `performance.now()`, registra um log com `method`, `url`, `duration` e `user-agent` e emite um `warn` quando a duração ultrapassa 500ms.
- **Registro global**: o interceptor é registrado globalmente em `src/main.ts` com `app.useGlobalInterceptors(new LoggingInterceptor())`.

- **Endpoints principais**:
	- `GET /fibonnaci/:n` — calcula recursivamente o n-ésimo número de Fibonacci no processo principal (`src/fibonnaci/fibonnaci.service.ts`).
	- `GET /fibonnaci/worker/:n` — delega o cálculo a um worker thread via `FibonacciWorkerHost` (`src/fibonnaci/fibonnaci.worker.host.ts`), que comunica com o worker implementado em `src/fibonnaci/fibonnaci.worker.ts`.

- **Como rodar**:

	```bash
	npm install
	npm run start:dev
	```

	Exemplos:

	```bash
	curl http://localhost:3000/fibonnaci/10
	curl http://localhost:3000/fibonnaci/worker/10
	```

- **Observações**:
	- O endpoint recursivo pode ser muito lento para valores altos de `n` — use a rota `worker` para deslocar o trabalho para uma thread separada.
	- O interceptor ajuda a identificar rotas lentas (log + aviso quando > 500ms) e pode ser estendido para coletar métricas ou enviar alertas.
