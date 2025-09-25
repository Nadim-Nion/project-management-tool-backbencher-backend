import express from 'express';
import { ProjectControllers } from './project.controller';
import validateRequest from '../../middlewares/validateRequest';
import { ProjectValidations } from './project.validation';
import auth from '../../middlewares/auth';
import { USER_ROLES_OBJ } from '../user/user.constant';

const router = express.Router();

router.post(
  '/create-project',
  auth(USER_ROLES_OBJ.Admin, USER_ROLES_OBJ.Manager, USER_ROLES_OBJ.Member),
  validateRequest(ProjectValidations.createProjectValidationSchema),
  ProjectControllers.createProject,
);

router.get('/', ProjectControllers.getAllProjects);

router.get(
  '/:projectId',
  auth(USER_ROLES_OBJ.Admin, USER_ROLES_OBJ.Manager, USER_ROLES_OBJ.Member),
  ProjectControllers.getSingleProject,
);

router.patch('/:projectId', auth(USER_ROLES_OBJ.Admin, USER_ROLES_OBJ.Manager, USER_ROLES_OBJ.Member), validateRequest(ProjectValidations.updateProjectValidationSchema), ProjectControllers.updateProject)

router.delete('/:projectId', auth(USER_ROLES_OBJ.Admin, USER_ROLES_OBJ.Manager, USER_ROLES_OBJ.Member), ProjectControllers.deleteProject)

export const ProjectRoutes = router;
