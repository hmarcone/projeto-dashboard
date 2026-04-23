import { CircleDollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card"
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";

export function Sales () {
  return (
    <Card className="flex-1">
        <CardHeader>
            <div className="flex items-center justify-center">
                <CardTitle className="text-lg sm:text-xl text-gray-800">
                    Últimos clientes
                </CardTitle>
                <CircleDollarSign className="ml-auto w-4 h-4" />
            </div>
            <CardDescription>
                Novos clientes nas últimas 24 horas
            </CardDescription>
        </CardHeader>    


        <CardContent className="w-8 h-8">
            <article className="flex items-center gap-2 border-b py-2">
                <Avatar className="w-8 h-8">
                    <AvatarImage src="https://github.com/devfraga.png" alt="Avatar" />
                    <AvatarFallback>DF</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <p className="text-sm sm:text-base font-semibold truncate">
                        Sujeito Programador
                    </p>
                    <span className="text-[12px] sm:text-sm text-gray-400" >teste@teste.com</span>
                </div>
            </article>
            <article className="flex items-center gap-2 border-b py-2">
                <Avatar className="w-8 h-8">
                    <AvatarImage src="https://github.com/devfraga.png" alt="Avatar" />
                    <AvatarFallback>DF</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <p className="text-sm sm:text-base font-semibold truncate">
                        Sujeito Programador
                    </p>
                    <span className="text-[12px] sm:text-sm text-gray-400" >teste@teste.com</span>
                </div>
            </article>
            <article className="flex items-center gap-2 border-b py-2">
                <Avatar className="w-8 h-8">
                    <AvatarImage src="https://github.com/devfraga.png" alt="Avatar" />
                    <AvatarFallback>DF</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <p className="text-sm sm:text-base font-semibold truncate">
                        Sujeito Programador
                    </p>
                    <span className="text-[12px] sm:text-sm text-gray-400" >teste@teste.com</span>
                </div>
            </article>

        </CardContent>
            

    </Card>
  );
}
