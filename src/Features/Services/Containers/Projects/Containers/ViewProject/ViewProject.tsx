import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { PiSquaresFourLight, PiShieldWarningLight } from 'react-icons/pi';
import { LuListChecks } from 'react-icons/lu';
import { DetailPageSkeleton } from '@/Common/Components/Skeletons/DetailPageSkeleton/DetailPageSkeleton';
import { EmptyDetail } from '@/Common/Components/EmptyDetail/EmptyDetail';
import InfoCard from '@/Common/Components/InfoCard/InfoCard';
import { Permify } from '@/Common/Components/Permify';
import StatusBadge from '@/Common/Components/StatusBadge/StatusBadge';
import { Table } from '@/Common/Components/Table';
import type { IColumn } from '@/Common/Components/Table/Interfaces';
import { PERMISSIONS } from '@/Constants/Permissions';
import type { ITask } from '@/Services/Tasks';
import { ProjectDrawer } from '../../Components/ProjectDrawer';
import ProjectOverview from './Components/ProjectOverview';
import { useViewProject } from './Hooks/useViewProject';

const taskColumns: IColumn<ITask>[] = [
  { id: 'taskName', label: 'Task name', sortable: false, width: '45%' },
  {
    id: 'status',
    label: 'Status',
    sortable: false,
    width: '20%',
    render: (value) => <StatusBadge status="tag" customText={String(value)} fontsize={12} />,
  },
  {
    id: 'createdAt',
    label: 'Created at',
    sortable: false,
    width: '35%',
    render: (value) => new Date(String(value)).toLocaleString(),
  },
];

export default function ViewProject() {
  const { projectId } = useParams<{ projectId: string }>();
  const id = Number(projectId);

  const {
    project,
    projectLoading,
    activeTab,
    handleTabChange,
    tasks,
    totalPages,
    tasksLoading,
    page,
    pageSize,
    searchTerm,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleTaskNavigate,
    editDrawerOpen,
    handleOpenEditDrawer,
    handleCloseEditDrawer,
  } = useViewProject(id);

  if (projectLoading) {
    return <DetailPageSkeleton />;
  }

  if (!project) {
    return <EmptyDetail message="This project could not be loaded." />;
  }

  return (
    <Permify permissions={PERMISSIONS.PROJECTS_READ} redirect={true}>
      <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', height: 'calc(100% - 16px)', overflow: 'hidden' }}>
        <InfoCard name={project.projectName} idText={`Project ID: ${project.id}`} />

        <Box sx={{ mt: '32px', mx: 3.5, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 'none' }}>
            <Tab icon={<PiSquaresFourLight size={25} />} iconPosition="start" label="OVERVIEW" />
            <Tab icon={<LuListChecks size={20} />} iconPosition="start" label="TASKS" />
          </Tabs>

          {activeTab === 0 && <ProjectOverview project={project} onEdit={handleOpenEditDrawer} />}

          {activeTab === 1 && (
            <Table
              data={tasks}
              columns={taskColumns}
              isHideCheckbox={true}
              isHideActionMenu={true}
              showSearchBarWithFilters={true}
              showFilters={false}
              searchPlaceholder="Search by name..."
              searchTerm={searchTerm}
              handleSearchChange={handleSearchChange}
              isLoading={tasksLoading}
              showPagination={true}
              page={page}
              totalPages={totalPages}
              rowsPerPage={String(pageSize)}
              onChangePage={handleChangePage}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              emptyStateMessage="No tasks available to display!"
              emptyStateIcon={<Box component={PiShieldWarningLight} sx={{ color: 'warning.main', fontSize: 80 }} />}
              selectableCols={[0]}
              onCellClick={(_colIndex, taskId) => handleTaskNavigate(taskId)}
              tableSx={{ borderRadius: 1, mb: '30px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
            />
          )}
        </Box>

        <ProjectDrawer
          open={editDrawerOpen}
          onClose={handleCloseEditDrawer}
          projectId={id}
          initialData={{
            projectName: project.projectName,
            projectDescription: project.projectDescription ?? '',
          }}
        />
      </Box>
    </Permify>
  );
}
