<ogc:FeatureTypeStyle>
  <name>Paris_Metro_Line_Color</name>
  <ogc:Style>
    <ogc:FeatureSymbolizer>
      <!-- 1. Define the renderer type (Color is best for discrete attributes) -->
      <ogc:LineSymbolizer>
        <!-- 2. Set the default appearance -->
        <ogc:Stroke>
          <ogc:CssParameter name="stroke">#000000</ogc:CssParameter> <!-- Default black line -->
          <ogc:CssParameter name="stroke-width">4</ogc:CssParameter>
          <ogc:CssParameter name="stroke-linejoin">round</ogc:CssParameter>
        </ogc:Stroke>
        
 
        <ogc:ColorMap name="line_color_map">
          <ogc:ColorRule>
            <!-- Map L1 to Marigold -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>1</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#F4B300</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L2 to Periwinkle -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>2</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#7A94C6</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L3 to Primrose -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>3</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#D9A664</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L3bis to Cobalt -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>3bis</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#4584C9</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L4 to Ruby -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>4</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#B22222</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L5 to Terracotta -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>5</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#E57222</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L6 to Fern -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>6</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#388E3C</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L7 to Ruby -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>7</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#C31818</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L7bis to Fern -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>7bis</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#388E3C</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L8 to Peony -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>8</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#F4A261</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L9 to Pearl Primrose -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>9</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#E3B88C</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L10 to Saffron -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>10</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#FFC107</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L11 to Apricot -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>11</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#FFB74D</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L12 to Verdant -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>12</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#4CAF50</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L13 to Cobalt -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>13</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#4584C9</ogc:CssParameter>
          </ogc:ColorRule>
          <ogc:ColorRule>
            <!-- Map L14 to Mulberry -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>14</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#6A1B9A</ogc:CssParameter>
          </ogc:ColorRule>
		  <ogc:ColorRule>
            <!-- Orlyval -->
            <ogc:AttributeFilter>
              <ogc:Name>ref</ogc:Name>
              <ogc:Value>Orlyval</ogc:Value>
            </ogc:AttributeFilter>
            <ogc:CssParameter name="stroke">#6A1B9A</ogc:CssParameter>
          </ogc:ColorRule>
        </ogc:ColorMap>
      </ogc:LineSymbolizer>
    </ogc:FeatureSymbolizer>
  </ogc:Style>
</ogc:FeatureTypeStyle>