import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Task } from '@/pages/Tasks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type TaskListProps = {
  tasks: Task[];
  onTasksChange: () => void;
  onEdit: (task: Task) => void;
};

export default function TaskList({ tasks, onTasksChange, onEdit }: TaskListProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const { toast } = useToast();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from('tasks').delete().eq('id', id);

      if (error) throw error;

      toast({
        title: 'Task deleted',
        description: 'The task has been deleted successfully.',
      });
      onTasksChange();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete task',
      });
    }
  };

  const handleToggleStatus = async (task: Task) => {
    try {
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      const { error } = await supabase
        .from('tasks')
        .update({ status: newStatus })
        .eq('id', task.id);

      if (error) throw error;

      toast({
        title: 'Task updated',
        description: `Task marked as ${newStatus}.`,
      });
      onTasksChange();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update task',
      });
    }
  };

  const formatDate = (date: string | null) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12 bg-muted/50 backdrop-blur-sm p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all">
            All <span className="ml-1.5 font-semibold">({tasks.length})</span>
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all">
            Pending <span className="ml-1.5 font-semibold">({tasks.filter((t) => t.status === 'pending').length})</span>
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all">
            Done <span className="ml-1.5 font-semibold">({tasks.filter((t) => t.status === 'completed').length})</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {filteredTasks.length === 0 ? (
        <Card className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-border/50">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-muted-foreground text-lg">No tasks yet</p>
            <p className="text-muted-foreground text-sm mt-1">Create your first task to get started</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task, index) => (
            <Card 
              key={task.id} 
              className="shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-border/50 hover:shadow-xl transition-all duration-300 overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`absolute top-0 left-0 w-1 h-full ${task.status === 'completed' ? 'bg-gradient-to-b from-primary to-accent' : 'bg-gradient-to-b from-muted-foreground/30 to-muted-foreground/10'}`} />
              
              <CardHeader className="pb-3 pl-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <CardTitle className={`text-lg ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
                        {task.title}
                      </CardTitle>
                      <Badge 
                        variant={task.status === 'completed' ? 'default' : 'secondary'}
                        className={task.status === 'completed' ? 'bg-gradient-to-r from-primary to-accent border-0' : ''}
                      >
                        {task.status === 'completed' ? '✓ Done' : '⏳ Pending'}
                      </Badge>
                    </div>
                    {task.description && (
                      <CardDescription className="line-clamp-2">{task.description}</CardDescription>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 pl-6">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>📅</span>
                    <span>{formatDate(task.due_date)}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleStatus(task)}
                      className="hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
                      title={task.status === 'pending' ? 'Mark as complete' : 'Mark as pending'}
                    >
                      {task.status === 'pending' ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEdit(task)}
                      className="hover:bg-accent/10 hover:text-accent hover:border-accent/50 transition-all"
                      title="Edit task"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(task.id)}
                      className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all"
                      title="Delete task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
