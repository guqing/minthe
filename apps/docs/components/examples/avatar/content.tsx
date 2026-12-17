import { User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@minthe/ui/avatar";

const PHOTO =
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=128&h=128&fit=crop&dpr=2&q=80";

const ContentExample = () => (
  <div className="flex items-center gap-3">
    <Avatar aria-label="Luna" size={40}>
      <AvatarImage src={PHOTO} />
      <AvatarFallback>Luna</AvatarFallback>
    </Avatar>
    <Avatar aria-label="Grace Hopper" size={40}>
      <AvatarFallback>Grace Hopper</AvatarFallback>
    </Avatar>
    <Avatar aria-label="Guest" size={40}>
      <AvatarFallback>
        <User strokeWidth={1.5} />
      </AvatarFallback>
    </Avatar>
    <Avatar aria-label="Acme docs" seed="acme-docs" size={40}>
      <AvatarFallback>Acme docs</AvatarFallback>
    </Avatar>
  </div>
);

export default ContentExample;
