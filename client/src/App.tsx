import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AdminProvider } from "@/contexts/AdminContext";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import Services from "@/pages/services";
import GitHub from "@/pages/github";
import Interview from "@/pages/interview";
import NonTechnical from "./pages/non-technical";
import Beliefs from "./pages/beliefs";
import AboutMe from "./pages/about-me";
import ContactMe from "./pages/contact-me";
import IWrite from "@/pages/i-write";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/github" component={GitHub} />
          <Route path="/interview" component={Interview} />
          <Route path="/non-technical" component={NonTechnical} />
          <Route path="/beliefs" component={Beliefs} />
          <Route path="/about-me" component={AboutMe} />
          <Route path="/i-write" component={IWrite} />
          <Route path="/contact-me" component={ContactMe} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AdminProvider>
    </QueryClientProvider>
  );
}

export default App;
