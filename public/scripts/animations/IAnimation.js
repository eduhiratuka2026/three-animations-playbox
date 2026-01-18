export class IAnimation {
  canStart(context) {}
  shouldStop(context) {}
  update(delta, context) {}
  reset(context) {}
  getPriority() {
    return 0;
  }
}
