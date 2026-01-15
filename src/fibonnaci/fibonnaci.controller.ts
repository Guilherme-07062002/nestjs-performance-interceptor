import { Controller, Get, Param } from '@nestjs/common';

@Controller('fibonnaci')
export class FibonnaciController {
    // Endpoint to calculate the fibonnaci number in recursive way
    @Get(':n')
    async calculate(@Param('n') n: number): Promise<{result : number}> {
        if (n <= 1) {
            return { result: n };
        }
        const result = (await this.calculate(n - 1)).result + (await this.calculate(n - 2)).result;
        return { result };
    }
}
