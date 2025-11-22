import Link from "next/link";
import { 
  FileText, 
  MessageSquare, 
  Upload, 
  Bot, 
  Sparkles, 
  Shield,
  Zap,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const features = [
    {
      icon: <Upload className="h-6 w-6" />,
      title: "Easy Upload",
      description: "Drag and drop your PDF files or click to upload. We support files up to 5MB."
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Smart Conversations",
      description: "Ask questions about your document and get instant, intelligent responses."
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: "AI-Powered",
      description: "Powered by advanced AI that understands context and provides accurate answers."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure & Private",
      description: "Your documents are processed securely and never stored permanently."
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Markdown Support",
      description: "Beautifully formatted responses with markdown for better readability."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Get answers in seconds with our optimized processing pipeline."
    }
  ];

  const steps = [
    {
      step: "1",
      title: "Upload PDF",
      description: "Upload your document with our simple drag-and-drop interface"
    },
    {
      step: "2",
      title: "Ask Questions",
      description: "Type your questions about the document content"
    },
    {
      step: "3",
      title: "Get Answers",
      description: "Receive intelligent, context-aware responses instantly"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-950 dark:via-blue-950/20 dark:to-indigo-950/10">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-blue-600">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              PDF Chat Assistant
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/chat">
              <Button variant="ghost" className="hidden sm:flex">
                Try Demo
              </Button>
            </Link>
            <Link href="/chat">
              <Button className="gap-2">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            AI-Powered Document Conversations
          </div>
          
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Chat with your{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              PDF documents
            </span>
          </h1>
          
          <p className="max-w-2xl text-xl text-muted-foreground leading-8">
            Upload your PDF files and have intelligent conversations with AI. Ask questions, 
            get summaries, find information, and understand your documents like never before.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/chat">
              <Button size="lg" className="gap-2 text-lg px-8 py-6">
                <Upload className="h-5 w-5" />
                Start Chatting Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              View Demo
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Free to use
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Secure processing
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Get started in three simple steps and unlock the power of AI-driven document analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <Card key={step.step} className="text-center border-0 shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-blue-600 text-white text-lg font-bold">
                    {step.step}
                  </div>
                </div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {step.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-16 bg-white/30 dark:bg-slate-900/30 rounded-3xl m-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Powerful Features
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Everything you need to understand and interact with your documents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-blue-600 p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to transform how you read documents?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join thousands of users who are already having smarter conversations with their PDFs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/chat">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="text-lg px-8 py-6 gap-2 font-semibold"
                >
                  <Upload className="h-5 w-5" />
                  Start Free Now
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8 border-t">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-blue-600">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              PDF Chat Assistant
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>© 2024 PDF Chat Assistant. Built with Next.js and AI magic.</p>
        </div>
      </footer>
    </div>
  );
}