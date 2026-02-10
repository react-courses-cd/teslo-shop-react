export const CustomFullScreenLoading = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 animate-spin border-primary rounded-full border-t-transparent "></div>
        <span className="text-lg font-medium">Espra un momento...</span>
      </div>
    </div>
  )
}
