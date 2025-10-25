import { HeartPulse } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center space-x-2">
              <HeartPulse className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">JJ HEALTH CARE</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Your trusted partner in home nursing.
            </p>
          </div>
          
          <div className="md:col-span-2 md:text-left lg:text-right">
            <h3 className="text-lg font-semibold text-foreground">Business Information</h3>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Business Name:</span> JJ HEALTH CARE
              </p>
              <p>
                <span className="font-medium text-foreground">Business Address:</span> No. 5, Geetham apartment, Kosi Mani Street, Padpanaba Nagar
              </p>
              <p>
                <span className="font-medium text-foreground">Contact:</span> <a href="mailto:devan_jayanthi@yahoo.com" className="hover:text-primary hover:underline">devan_jayanthi@yahoo.com</a>
              </p>
            </div>
          </div>
        </div>
        <hr className="my-8 border-border" />
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} JJ HEALTH CARE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
