import status from 'http-status';
import QueryBuilder from '../../builder/QueryBuilder';
import AppError from '../../errors/AppError';
import { Project } from './proejct.model';
import { TProject } from './project.interface';

const createProjectIntoDB = async (payload: TProject) => {
  const result = await Project.create(payload);

  return result;
};

const getAllProjectsFromDB = async (query: Record<string, unknown>) => {
  const projectQuery = new QueryBuilder(Project.find(), query);

  const result = await projectQuery.modelQuery;
  const meta = await projectQuery.countTotal();

  return {
    meta,
    result,
  };
};

const getSingleProjectFromDB = async (projectId: string) => {
       const isProjectExists = await Project.findById(projectId);
       if(!isProjectExists){
              throw new AppError(status.NOT_FOUND, 'Project is not found')
       }

       const result = await Project.findById(projectId);
       return result;
};

const updateProjectIntoDB = async(projectId: string, payload: Record<string, unknown>) => {
       const isProjectExists = await Project.findById(projectId);
       if(!isProjectExists){
              throw new AppError(status.NOT_FOUND, 'Project is not found')
       }

       const result = await Project.findByIdAndUpdate(projectId, payload, {
              new: true,
              runValidators: true
       });

       return result;
}

const deleteProjectFromDB = async(projectId: string) => {
const isProjectExists = await Project.findById(projectId);
       if(!isProjectExists){
              throw new AppError(status.NOT_FOUND, 'Project is not found')
       }
const result = await Project.findByIdAndDelete(projectId);
return result;
}

export const ProjectServices = {
  createProjectIntoDB,
  getAllProjectsFromDB,
  getSingleProjectFromDB,
  updateProjectIntoDB,
  deleteProjectFromDB
};
