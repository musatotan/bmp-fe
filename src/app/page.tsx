import { Button, Input } from "@/components/ui";
import { User, Mail, Building2 } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-24 select-none bg-brand-white">
      <div className="space-y-6 flex flex-col items-center max-w-md w-full">
        {/* Button variants */}
        <div className="flex gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>

        {/* Input variants */}
        <Input
          label="Username"
          icon={User}
          placeholder="Enter your username"
          size="md"
        />

        <Input
          label="Email Address"
          icon={Mail}
          placeholder="you@example.com"
          preContent="We'll never share your email with anyone else."
          size="lg"
        />

        <Input
          label="Company Name"
          icon={Building2}
          placeholder="Your company"
          error="This field is required"
          size="sm"
        />

        <Input
          label="Success Example"
          placeholder="All good!"
          success={true}
          postContent={
            <span className="text-blue-600">
              💡 This will be displayed publicly
            </span>
          }
        />
      </div>
    </main>
  );
}
