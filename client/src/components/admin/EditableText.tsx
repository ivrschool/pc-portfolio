import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/contexts/AdminContext";
import { Edit, Save, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  type?: "text" | "textarea";
  className?: string;
  placeholder?: string;
  children?: React.ReactNode;
}

export function EditableText({ 
  value, 
  onSave, 
  type = "text", 
  className,
  placeholder,
  children 
}: EditableTextProps) {
  const { isAdmin, isEditMode } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(value);
    setIsEditing(false);
  };

  if (!isAdmin || !isEditMode) {
    return children || <span className={className}>{value}</span>;
  }

  if (isEditing) {
    return (
      <div className="relative group">
        {type === "textarea" ? (
          <Textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            placeholder={placeholder}
            className={cn("min-h-20", className)}
            data-testid="editable-textarea"
          />
        ) : (
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            placeholder={placeholder}
            className={className}
            data-testid="editable-input"
          />
        )}
        <div className="flex gap-1 mt-2">
          <Button size="sm" onClick={handleSave} data-testid="button-save-edit">
            <Save className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} data-testid="button-cancel-edit">
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group cursor-pointer" onClick={() => setIsEditing(true)}>
      {children || <span className={className}>{value}</span>}
      <Button
        size="sm"
        variant="ghost"
        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        data-testid="button-start-edit"
      >
        <Edit className="h-3 w-3" />
      </Button>
    </div>
  );
}