/// <reference path="mock.d.ts" />
/// <reference path="request.d.ts" />

/**
 * 权限对象
 */
interface IAuthority {
  uuid: string;
  roleName: string;
  description: string;
  updateTime: number;
  createTime: number;
}
