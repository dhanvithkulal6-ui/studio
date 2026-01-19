import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Facebook, Twitter, Instagram, Mail, Phone, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Support | LifeCare Hub',
};

const faqs = [
    {
        question: "How do I list a medicine for donation?",
        answer: "Navigate to the 'List a Medicine' page from the sidebar. Fill in all the required details accurately, including the medicine's name, batch number, expiry date, and upload a clear photo. Once submitted, it will be sent for verification."
    },
    {
        question: "What are the criteria for a medicine to be accepted?",
        answer: "Medicines must have at least 6 months remaining before their expiry date. The packaging should be intact and sealed. Our pharmacists verify each listing to ensure it meets safety and quality standards."
    },
    {
        question: "How can I request a medicine?",
        answer: "Use the 'Find Medicine' page to search for what you need. If available and verified, you can click the 'Request' button. Your request will then be processed."
    },
    {
        question: "Is there a cost for requesting medicines?",
        answer: "No, LifeCare Hub is a non-profit platform. All medicines are donated and provided to those in need free of charge. You may only be asked to cover delivery fees."
    }
]

const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
]

export default function SupportPage() {
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Center</h1>
        <p className="text-muted-foreground">
          Find answers to your questions and get in touch with our team.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <a href="mailto:support@lifecarehub.com" className="flex items-center gap-3 group">
                    <Mail className="h-5 w-5 text-primary"/>
                    <span className="text-muted-foreground group-hover:text-foreground">support@lifecarehub.com</span>
                </a>
                <a href="tel:+1234567890" className="flex items-center gap-3 group">
                    <Phone className="h-5 w-5 text-primary"/>
                    <span className="text-muted-foreground group-hover:text-foreground">+1 (234) 567-890</span>
                </a>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Connect with Us</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex gap-4">
                    {socialLinks.map(link => (
                        <Button key={link.name} variant="outline" size="icon" asChild>
                            <a href={link.href} aria-label={link.name}><link.icon className="h-5 w-5"/></a>
                        </Button>
                    ))}
                </div>
                <Button variant="secondary">
                    <Share2 className="mr-2 h-4 w-4"/>
                    Share with a friend
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
