import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appPermission]',
  standalone: true
})
export class PermissionDirective {

  private userPermissions = ['CREATE_TASK', 'EDIT_TASK']; // mock

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appPermission(permission: string) {
    this.viewContainer.clear();

    if (this.userPermissions.includes(permission)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}
