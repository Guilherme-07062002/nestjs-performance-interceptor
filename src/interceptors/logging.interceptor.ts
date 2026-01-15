import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    private readonly logger = new Logger(LoggingInterceptor.name);

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        // 1. Antes da requisição chegar ao Handler (Controller)
        const ctx = context.switchToHttp();
        const request = ctx.getRequest();
        const userAgent = request.get('user-agent') || '';
        const { method, url } = request;

        const now = performance.now(); // Mais preciso que Date.now()

        // 2. O 'handle()' invoca o controller. O 'pipe' manipula o retorno (depois do controller)
        return next.handle().pipe(
        tap(() => {
            const after = performance.now();
            const duration = (after - now).toFixed(2); // Arredonda para 2 casas decimais
            
            // Log estruturado (fácil de ler em ferramentas como Datadog/CloudWatch)
            this.logger.log(
            `${method} ${url} ${duration}ms - ${userAgent}`,
            );
            
            // DICA PRO: Aqui você poderia lançar um alerta se duration > 500ms
            if (Number(duration) > 500) {
            this.logger.warn(`⚠️ Rota lenta detectada: ${method} ${url}`);
            }
        }),
   );
  }
}