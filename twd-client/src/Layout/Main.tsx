import { Navigation } from './Navigation/Navigation'
import { Spinner } from './Spinner/Spinner';


export default function Main(props) {
  return (
    <>
      {/*
        Update template:
        ```
        <html class="h-full bg-gray-900">
        <body class="h-full">
        ```
      */}
      <div className="min-h-full">
        
        <Navigation />
        <Spinner />
        <main>
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 text-gray-300 wrap-anywhere">
            {props.content}
          </div>
        </main>
      </div>
    </>
  )
}
