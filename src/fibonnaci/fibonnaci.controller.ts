import { Controller, Get, Param } from '@nestjs/common';
import { FibonnaciService } from './fibonnaci.service';

@Controller('fibonnaci')
export class FibonnaciController {
    constructor(private readonly fibonnaciService: FibonnaciService) { }

    // Endpoint to calculate the fibonnaci number in recursive way
    @Get(':n')
    async calculate(@Param('n') n: number): Promise<{result : number}> {
        return await this.fibonnaciService.calculate(n);
    }
}
