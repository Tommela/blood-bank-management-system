

const Title = ({title}) => {
  return (
    <>
          <div className=" mb-5">
            <h1 className=" font-mono text-lg"> {title} to Blood Bank</h1>
            <p className=" text-gray-700 text-sm">
              Welcome to Blood Bank, you have to {title} firstly!
            </p>
            <hr className=" border border-gray-500" />
          </div>
    </>
  )
}

export default Title