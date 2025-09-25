import status from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { ProjectServices } from './project.service';

const createProject = catchAsync(async (req, res) => {
  const result = await ProjectServices.createProjectIntoDB(req.body);

  sendResponse(res, {
    statusCode: status.CREATED,
    success: true,
    message: 'Project is created successfully',
    data: result,
  });
});

const getAllProjects = catchAsync(async (req, res) => {
  const result = await ProjectServices.getAllProjectsFromDB(req.query);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: 'All Projects are retrived successfully',
    meta: result.meta,
    data: result.result,
  });
});

const getSingleProject = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const result = await ProjectServices.getSingleProjectFromDB(projectId as string);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: 'Projects is retrived successfully',
    data: result,
  });
});

const updateProject = catchAsync(async (req , res) => {
const {projectId} = req.params;

const result = await ProjectServices.updateProjectIntoDB(projectId as string, req.body);

sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: 'Project is updated successfully',
    data: result,
  });
});

const deleteProject = catchAsync(async (req , res) => {
const {projectId} = req.params;
const result = await ProjectServices.deleteProjectFromDB(projectId as string);

sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: 'Project is deleted successfully',
    data: result,
  });
})

export const ProjectControllers = {
  createProject,
  getAllProjects,
  getSingleProject,
  updateProject,
  deleteProject
};
