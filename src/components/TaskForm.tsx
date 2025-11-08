import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Task } from '@/pages/Tasks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  description: z.string().max(1000, 'Description is too long').optional(),
  due_date: z.string().optional(),
});

type TaskFormProps = {
  onTaskCreated: () => void;
  onTaskUpdated: () => void;
  editingTask: Task | null;
  onCancelEdit: () => void;
};

export default function TaskForm({
  onTaskCreated,
  onTaskUpdated,
  editingTask,
  onCancelEdit,
}: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setDueDate(editingTask.due_date || '');
    }
  }, [editingTask]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      taskSchema.parse({ title, description, due_date: dueDate });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          variant: 'destructive',
          title: 'Validation Error',
          description: error.errors[0].message,
        });
        return;
      }
    }

    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      if (editingTask) {
        const { error } = await supabase
          .from('tasks')
          .update({
            title,
            description: description || null,
            due_date: dueDate || null,
          })
          .eq('id', editingTask.id);

        if (error) throw error;

        toast({
          title: 'Task updated',
          description: 'Your task has been updated successfully.',
        });
        onTaskUpdated();
      } else {
        const { error } = await supabase.from('tasks').insert({
          user_id: user.id,
          title,
          description: description || null,
          due_date: dueDate || null,
          status: 'pending',
        });

        if (error) throw error;

        toast({
          title: 'Task created',
          description: 'Your task has been created successfully.',
        });
        onTaskCreated();
      }

      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'Failed to save task',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    onCancelEdit();
  };

  return (
    <Card className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-border/50 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          {editingTask ? (
            <>
              <span className="text-accent">✏️</span>
              Edit Task
            </>
          ) : (
            <>
              <span className="text-primary">✨</span>
              Create New Task
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">Title *</Label>
            <Input
              id="title"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">Description</Label>
            <Textarea
              id="description"
              placeholder="Add more details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="resize-none transition-all focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="due_date" className="text-sm font-medium">Due Date</Label>
            <Input
              id="due_date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button 
              type="submit" 
              disabled={loading}
              className="flex-1 h-11 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-md hover:shadow-lg"
            >
              {loading ? 'Saving...' : editingTask ? 'Update Task' : 'Create Task'}
            </Button>
            {editingTask && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleCancel}
                className="h-11 hover:bg-muted transition-all"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
