import { useGetChapterQuery, useUpdateChapterStatusMutation } from '@/Services/Chapters';
import { toast } from '@/Common/Components/ToastMessages';
import { ChapterUpdateError, ChapterUpdateSuccess } from '@/Constants/ToastMessages';

export function useViewChapter(chapterId: number) {
  const { data: chapter, isLoading: chapterLoading } = useGetChapterQuery({ id: chapterId });
  const [updateChapterStatus, { isLoading: isUpdating }] = useUpdateChapterStatusMutation();

  const handleToggleStatus = async () => {
    if (!chapter) return;
    try {
      await updateChapterStatus({ id: chapterId, status: chapter.status === 'Unread' ? 'Read' : 'Unread' }).unwrap();
      toast.success(ChapterUpdateSuccess);
    } catch {
      toast.error(ChapterUpdateError);
    }
  };

  return { chapter, chapterLoading, isUpdating, handleToggleStatus };
}
