import React, { useEffect, useState } from "react";
import { Space, Image, List, Card, Input, Typography } from "antd";

function App() {
  const [SearchedText, setSearchedText] = useState("");
  const [dataSource, setDataSource] = useState("");
  const [loading, setLoading] = useState(false)
  const [previewImages, setPreviewImages] = useState([])

  useEffect(() => {
    setLoading(true)
    fetch(`https://dummyjson.com/products/search?q=${SearchedText}`)
      .then((res) => res.json())
      .then((response) => {
        setLoading(false)
        setDataSource(response.products);
      });
  }, [SearchedText]);
  return (
    <div>
    <Space style={{padding: "0px 16px"}} direction="vertical"></Space>

      <Typography.Title style={{ textAlign: "center", fontFamily: "sanserif" }}>
        Photo Gallery
      </Typography.Title>

      <Input.Search
        style={{ maxWidth: 500, display: "flex", margin: "auto" }}
        onSearch={(value) => {
          setSearchedText(value);
        }}
      ></Input.Search>

      <List
      loading={loading}
        dataSource={dataSource}
        grid={{xs:1,sm:2,md:3,lg:4,xl:5,xxl:6}}
        renderItem={(item) => {
          return <Card hoverable key={item.id} style={{height:300, margin:12}}>
            <Image src={item.thumbnail} preview={{visible:false}} onClick={()=>{
              setPreviewImages(item.images)
            }}></Image>
          </Card>;
        }}
        
      ></List>

        {
          previewImages.length > 0 ? (
            <Image.PreviewGroup preview={{visible:previewImages.length, onVisibleChange:(value)=>{
              if(!value){
                setPreviewImages([])
              }
            }}}>
              {previewImages.map((image)=>{
                return <Image src={image} />
              })}
            </Image.PreviewGroup>
          ):null
        }

      
         
      
    </div>
  );
}

export default App;
