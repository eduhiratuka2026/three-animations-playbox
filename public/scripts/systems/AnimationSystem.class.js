export class AnimationSystem {
  constructor(animations) {
    this.animations = animations;
    this.current = null;
  }

  update(delta, context) {
    // Se a atual deve parar
    if (this.current && this.current.shouldStop(context)) {
      this.current.reset(context);
      this.current = null;
    }

    // Escolhe nova animação
    if (!this.current) {
      const candidates = this.animations
        .filter((a) => a.canStart(context))
        .sort((a, b) => b.getPriority() - a.getPriority());

      this.current = candidates[0] || null;
    }

    // Atualiza animação ativa
    if (this.current) {
      this.current.update(delta, context);
    }
  }
}
