import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BadgeDollarSign, DollarSign, Percent } from "lucide-react";
import { Users } from "lucide-react";
import  ChartOverview from "../components/ui/chartDashboard";
import { Sales } from "@/components/ui/sales";

export default function Home() {
  return (
      <main className="sm:ml-14 p-4">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-center">
                <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
                  Total vendas
                </CardTitle>
                <DollarSign className="ml-auto w-4 h-4" />
              </div>

              <CardDescription>
                Total vendas em 90 dias
              </CardDescription>

              <CardContent className="px-0.5">
                <p className="text-base sm:text-lg font-bold">R$ 42.000,00</p>
              </CardContent>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-center">
                <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
                  Novos clientes
                </CardTitle>
                <Users className="ml-auto w-4 h-4" />
              </div>

              <CardDescription>
                Novos clientes em 30 dias
              </CardDescription>

              <CardContent className="px-0.5">
                <p className="text-base sm:text-lg font-bold">234</p>
              </CardContent>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-center">
                <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
                  Pedidos hoje
                </CardTitle>
                <Percent className="ml-auto w-4 h-4" />
              </div>

              <CardDescription>
                Total de pedidos realizados hoje
              </CardDescription>

              <CardContent className="px-0.5">
                <p className="text-base sm:text-lg font-bold">65</p>
              </CardContent>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-center">
                <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
                  Total pedidos
                </CardTitle>
                <BadgeDollarSign className="ml-auto w-4 h-4" />
              </div>

              <CardDescription>
                Total de pedidos em 30 dias
              </CardDescription>

              <CardContent className="px-0.5">
                <p className="text-base sm:text-lg font-bold">2300</p>
              </CardContent>
            </CardHeader>
          </Card>


        </section >

        {/* <section className="mt-4 flex-4 flex-col md:flex-row gap-4" style={{ width: "42rem", display: "flex" }}> */}
        {/* <section className="mt-4 grid grid-cols-2 lg:grid-cols-2 gap-4"> */}
        <section className="mt-4 flex flex-col md:flex-row gap-4">

          <ChartOverview/>
          <Sales/>
        </section>

      </main>
  );
}
