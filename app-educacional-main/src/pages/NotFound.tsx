import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-destructive/5 p-4 flex items-center justify-center">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="text-8xl mb-6">🤔</div>
          <h1 className="text-4xl font-bold text-primary mb-4">Oops!</h1>
          <h2 className="text-xl text-muted-foreground mb-6">
            Parece que você se perdeu na nossa aventura educacional!
          </h2>
          <p className="text-muted-foreground mb-8">
            A página que você procura não existe ou foi movida para outro lugar.
          </p>
          
          <div className="flex flex-col gap-3">
            <Button
              onClick={() => window.location.href = "/"}
              variant="hero"
              size="lg"
              className="w-full"
            >
              <Home className="mr-2" size={16} />
              Voltar ao Quiz Critters
            </Button>
            <Button
              onClick={() => window.history.back()}
              variant="outline"
              size="lg"
              className="w-full"
            >
              <ArrowLeft className="mr-2" size={16} />
              Voltar à Página Anterior
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
