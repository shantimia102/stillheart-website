import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ButtonProps } from "@/components/ui/button";
import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface CustomButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: "default" | "therapy" | "outline-therapy";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  href?: string;
  external?: boolean;
}

const CustomButton = ({
  className,
  variant = "default",
  size = "md",
  href,
  external = false,
  children,
  ...props
}: CustomButtonProps) => {
  // Size-based padding + text
  const sizeClasses =
    size === "sm"
      ? "px-5 py-2.5 text-sm"
      : size === "lg"
      ? "px-9 py-5 text-base"
      : "px-7 py-3.5 text-sm"; // md default

  // Variant styles
  const buttonClasses = cn(
    "transition-all duration-300 rounded-sm font-medium tracking-widest",
    variant === "therapy" &&
      "bg-therapy-rose hover:bg-therapy-rose/90 text-white",
    variant === "outline-therapy" &&
      "border-2 border-accent text-accent hover:bg-accent hover:text-white bg-transparent",
    sizeClasses,
    className
  );

  // External link
  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses}
        style={{ display: "inline-block", textDecoration: "none" }}
      >
        {children}
      </a>
    );
  }

  // Internal link
  if (href) {
    return (
      <Link
        to={href}
        className={buttonClasses}
        style={{ display: "inline-block", textDecoration: "none" }}
      >
        {children}
      </Link>
    );
  }

  // Regular button
  return (
    <Button
      variant={variant === "therapy" || variant === "outline-therapy" ? "default" : variant}
      className={buttonClasses}
      {...props}
    />
  );
};

export default CustomButton;