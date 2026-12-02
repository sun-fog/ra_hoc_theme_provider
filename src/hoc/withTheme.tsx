import { forwardRef, type ComponentType, type ForwardRefExoticComponent, type PropsWithoutRef, type Ref, type RefAttributes } from 'react';

/**
 * HOC, который передаёт оборачиваемому компоненту проп theme
 * и остальные пропсы без изменений.
 *
 * Оборачиваемый компонент сам объявляет тип пропсов, включая theme.
 * HOC сохраняет displayName исходного компонента и поддерживает forwardRef.
 */
export function withTheme<P extends object, T extends object = object>(
  WrappedComponent:
    | ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<T>>
    | ComponentType<P>
): ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<T>> {
  const componentName =
    WrappedComponent.displayName ?? WrappedComponent.name ?? 'Component';

  const WithTheme = forwardRef<T, P>((props, ref) => {
    // Приведение типов безопасно: обычные компоненты без Ref не конфликтуют
    // с пропом ref, который просто игнорируется.
    const ComponentWithRef =
      WrappedComponent as ForwardRefExoticComponent<
        PropsWithoutRef<P> & RefAttributes<T>
      >;
    return <ComponentWithRef ref={ref as Ref<T>} {...props} />;
  });

  WithTheme.displayName = `withTheme(${componentName})`;
  return WithTheme;
}
