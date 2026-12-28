import { useGetTaskQuery, useUpdateTaskStatusMutation } from '@/Services/Tasks';
import { toast } from '@/Common/Components/ToastMessages';
import { TaskUpdateError, TaskUpdateSuccess } from '@/Constants/ToastMessages';

export function useViewTask(taskId: number) {
  const { data: task, isLoading: taskLoading } = useGetTaskQuery({ id: taskId });
  const [updateTaskStatus, { isLoading: isUpdating }] = useUpdateTaskStatusMutation();

  const handleToggleStatus = async () => {
    if (!task) return;
    try {
      await updateTaskStatus({ id: taskId, status: task.status === 'Open' ? 'Done' : 'Open' }).unwrap();
      toast.success(TaskUpdateSuccess);
    } catch {
      toast.error(TaskUpdateError);
    }
  };

  return { task, taskLoading, isUpdating, handleToggleStatus };
}
