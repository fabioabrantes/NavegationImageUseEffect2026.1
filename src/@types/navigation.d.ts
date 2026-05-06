export declare global {
  namespace ReactNavigation {
    interface RootParamList {
      PageA: undefined;
      PageB: {
        user: {
          name: string;
          cpf: string;
        };
      };
      PageC: { numero?: number } | undefined;
      Home: undefined;
      Perfil: undefined;
      Config: undefined;

      NavigationTab: undefined;
      NavigationDrawer: undefined;
    }
  }
}
