import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-extrabold mb-4 text-center">Get in Touch</h1>
        <p className="text-zinc-500 text-center mb-12">
          Have a question or want to collaborate? I'd love to hear from you.
        </p>
        
        <form className="space-y-6 glass p-8 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <Input id="name" placeholder="Your name" className="rounded-xl h-12" />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" type="email" placeholder="Your email" className="rounded-xl h-12" />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium">Subject</label>
            <Input id="subject" placeholder="What's this about?" className="rounded-xl h-12" />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <Textarea id="message" placeholder="Your message..." className="min-h-[150px] rounded-xl" />
          </div>
          <Button className="w-full h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
